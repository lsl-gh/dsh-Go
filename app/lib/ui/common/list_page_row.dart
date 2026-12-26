// The one row anatomy of the list pages (automation, background jobs, skills,
// the phone app list and action log).

import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart'
    show LayerHandle, OffsetLayer, PaintingContext, PictureLayer, RenderProxySliver, SliverGeometry;

import '../../feel/feel.dart';
import '../../l10n/l10n.dart';
import '../settings/index/spot_anchor.dart' show anchorSpot;
import '../settings/index/spots.dart' show SettingSpot;
import '../theme/theme.dart';
import 'app_sheet.dart' show groupTitleStyle;
import 'overview_card.dart' show OverviewChevron;

/// 列表页的行:
///
/// ```
/// │ ◌  主标题(一行)                 元信息 › │
/// │    副标题(一行)                          │
/// ```
///
/// - 左边 32 宽的图形位:默认 20 号线性图标、次要色,**不带底色**;也可以
///   放状态点、头像这类自定义图形([leading]);
/// - 单行最低 52、两行最低 64;左右可见内容离卡片边都是 16;
/// - 右侧放元信息文字([meta])或任意组件([trailing]),最后是可选的 ›。
class ListPageRow extends StatelessWidget {
  const ListPageRow({
    super.key,
    this.icon,
    this.leading,
    this.leadingWidth = glyphSlot,
    this.title,
    this.spot,
    this.titleStyle,
    this.titleNote,
    this.titleMaxLines = 1,
    this.subtitle,
    this.subtitleColor,
    this.subtitleMaxLines = 1,
    this.badge,
    this.value,
    this.meta,
    this.metaColor,
    this.trailing,
    this.trailingSemanticLabel,
    this.onTap,
    this.chevron,
    this.danger = false,
    this.iconColor,
  }) : assert(title != null || spot != null);

  final IconData? icon;

  /// Custom glyph (status dot, avatar); wins over [icon].
  final Widget? leading;

  /// Width of the glyph slot: 32, or 40 for app-style icons (plugins).
  final double leadingWidth;

  /// Defaults to [spot]'s title.
  final String? title;

  /// The row in the settings index (its anchor and, unless [title] says
  /// otherwise, its title).
  final SettingSpot? spot;

  /// Replaces the title style (monospace command lines).
  final TextStyle? titleStyle;

  /// A few words after the title, in the tertiary colour and cut first when
  /// the line is short (a search result's matching synonym).
  final String? titleNote;
  final int titleMaxLines;
  final String? subtitle;
  final Color? subtitleColor;
  final int subtitleMaxLines;

  /// Small widget right after the title (a tag).
  final Widget? badge;

  /// Right-aligned current value (a setting, a fact): body size, secondary
  /// colour.
  final String? value;

  /// Right-aligned secondary text (a time, a count): small, tertiary.
  final String? meta;
  final Color? metaColor;
  final Widget? trailing;

  /// Names a separate trailing control without merging it with the row action.
  final String? trailingSemanticLabel;
  final VoidCallback? onTap;

  /// Defaults to "has [onTap] and no [trailing]".
  final bool? chevron;
  final bool danger;
  final Color? iconColor;

  static const glyphSlot = 32.0;
  static const gap = 12.0;
  static const horizontal = 16.0;

  /// Right padding of a row ending in a switch or chevron: the switch's track
  /// and the chevron's ink both end [horizontal] in, like a value or a capsule.
  static const trailingPad = 12.0;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final scheme = theme.colorScheme;
    final colors = DshColors.of(context);
    final showChevron = chevron ?? (onTap != null && trailing == null);
    final two = subtitle != null && subtitle!.isNotEmpty;
    final glyph =
        leading ??
        (icon == null
            ? null
            : Icon(icon, size: 20, color: iconColor ?? (danger ? colors.danger : scheme.onSurfaceVariant)));
    final resolvedTitle = title ?? spot!.title(context.l10n);
    final resolvedTitleStyle =
        titleStyle ??
        theme.textTheme.bodyLarge?.copyWith(
          fontSize: 15,
          height: 1.4,
          color: danger ? colors.danger : scheme.onSurface,
        );
    final note = titleNote;
    final titleText = note == null || note.isEmpty
        ? Text(resolvedTitle, maxLines: titleMaxLines, overflow: TextOverflow.ellipsis, style: resolvedTitleStyle)
        : Text.rich(
            TextSpan(
              text: resolvedTitle,
              children: [
                TextSpan(
                  text: ' · $note',
                  style: TextStyle(color: colors.textTertiary),
                ),
              ],
            ),
            maxLines: titleMaxLines,
            overflow: TextOverflow.ellipsis,
            style: resolvedTitleStyle,
          );
    Widget row(double maxValueWidth) => InkWell(
      onTap: feelTap(onTap),
      splashFactory: rowSplash(context),
      child: ConstrainedBox(
        constraints: BoxConstraints(minHeight: two ? 64 : 52),
        child: Padding(
          padding: EdgeInsets.fromLTRB(
            horizontal,
            10,
            showChevron || trailing is Switch ? trailingPad : horizontal,
            10,
          ),
          child: Row(
            children: [
              if (glyph != null) ...[
                SizedBox(
                  width: leadingWidth,
                  child: Center(child: glyph),
                ),
                const SizedBox(width: gap),
              ],
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    if (badge case final badge?)
                      Row(
                        children: [
                          Flexible(child: titleText),
                          const SizedBox(width: 8),
                          badge,
                        ],
                      )
                    else
                      titleText,
                    if (two) ...[
                      const SizedBox(height: 2),
                      Text(
                        subtitle!,
                        maxLines: subtitleMaxLines,
                        overflow: TextOverflow.ellipsis,
                        style: theme.textTheme.bodySmall?.copyWith(color: subtitleColor ?? colors.textTertiary),
                      ),
                    ],
                  ],
                ),
              ),
              if (value case final value? when value.isNotEmpty) ...[
                const SizedBox(width: 12),
                // At most 45% of the row: a long value wraps instead of
                // squeezing the title; a short one hugs the right edge.
                ConstrainedBox(
                  constraints: BoxConstraints(maxWidth: maxValueWidth),
                  child: Text(
                    value,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    textAlign: TextAlign.end,
                    style: AppType.tabular(theme.textTheme.bodyMedium!.copyWith(color: scheme.onSurfaceVariant)),
                  ),
                ),
              ],
              if (meta case final meta? when meta.isNotEmpty) ...[
                const SizedBox(width: 12),
                Text(
                  meta,
                  style: AppType.tabular(theme.textTheme.bodySmall!.copyWith(color: metaColor ?? colors.textTertiary)),
                ),
              ],
              if (trailing case final trailing?) ...[
                const SizedBox(width: 12),
                SwitchTheme(
                  data: SwitchTheme.of(context).copyWith(materialTapTargetSize: MaterialTapTargetSize.shrinkWrap),
                  child: trailingSemanticLabel == null
                      ? trailing
                      : Semantics(label: trailingSemanticLabel, child: trailing),
                ),
              ],
              if (showChevron) ...[const SizedBox(width: 4), const OverviewChevron()],
            ],
          ),
        ),
      ),
    );
    // Only rows with a value need their width (a LayoutBuilder can't report
    // intrinsics, which dialogs ask for).
    if (value == null || value!.isEmpty) return anchorSpot(spot, row(double.infinity));
    return anchorSpot(spot, LayoutBuilder(builder: (context, c) => row(c.maxWidth * 0.45)));
  }
}

/// A card of [ListPageRow]s: card-tier glass, radius 20, rows touching (no
/// dividers), 4 above and below.
class ListPageCard extends StatelessWidget {
  const ListPageCard({
    super.key,
    required this.children,
    this.title,
    this.spot,
    this.margin = const EdgeInsets.fromLTRB(16, 0, 16, 0),
  });

  final List<Widget> children;

  /// The card as one place in the settings index (a group of choices): its
  /// rows are where a search result lands.
  final SettingSpot? spot;

  /// Small faint group title above the card.
  final String? title;
  final EdgeInsetsGeometry margin;

  @override
  Widget build(BuildContext context) {
    final themeStyle = DshThemeStyle.of(context);
    final radius = themeStyle.pack == null ? AppShape.radiusLg : themeStyle.scaledBorderRadius(AppShape.lg);
    final shape = themeStyle.pack == null
        ? const RoundedSuperellipseBorder(borderRadius: AppShape.radiusLg)
        : themeStyle.shapeFor(radius);
    return Padding(
      padding: margin,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        mainAxisSize: MainAxisSize.min,
        children: [
          if (title case final title?)
            Padding(
              // Like SheetGroup: 8 in from the card, on the page's 24 column.
              padding: const EdgeInsets.fromLTRB(8, 0, 8, 8),
              child: Semantics(header: true, child: Text(title, style: groupTitleStyle(context))),
            ),
          GlassSurface(
            tier: GlassTier.card,
            borderRadius: radius,
            child: Material(
              type: MaterialType.transparency,
              clipBehavior: Clip.antiAlias,
              shape: shape,
              child: Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: anchorSpot(
                  spot,
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    mainAxisSize: MainAxisSize.min,
                    children: children,
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// A [ListPageCard] whose rows are built lazily.
///
/// The card is the same card-tier glass as [ListPageCard] (same radius, shape,
/// fill, edge and shadow) painted once behind a [SliverList] instead of a
/// [Column], so only the rows on screen are built and laid out. A long catalog
/// (the skills page lists hundreds of rows) no longer builds every row in the
/// frame that opens the page.
class SliverListPageCard extends StatelessWidget {
  const SliverListPageCard({
    super.key,
    required this.itemCount,
    required this.itemBuilder,
    this.margin = const EdgeInsets.fromLTRB(16, 0, 16, 0),
  });

  final int itemCount;
  final IndexedWidgetBuilder itemBuilder;
  final EdgeInsetsGeometry margin;

  @override
  Widget build(BuildContext context) {
    final themeStyle = DshThemeStyle.of(context);
    final radius = themeStyle.pack == null ? AppShape.radiusLg : themeStyle.scaledBorderRadius(AppShape.lg);
    final shape = themeStyle.pack == null
        ? const RoundedSuperellipseBorder(borderRadius: AppShape.radiusLg)
        : themeStyle.shapeFor(radius);
    final finish = GlassSurface(tier: GlassTier.card, borderRadius: radius).resolveFinish(context);
    final direction = Directionality.of(context);
    final resolvedMargin = margin.resolve(direction);
    final cornerRadius = radius.resolve(direction).topLeft.x;
    return _SliverListPageCard(
      finish: finish,
      shape: shape,
      margin: resolvedMargin,
      textDirection: direction,
      child: SliverPadding(
        padding: EdgeInsets.fromLTRB(resolvedMargin.left, 4, resolvedMargin.right, 4),
        sliver: SliverList.builder(
          itemCount: itemCount,
          itemBuilder: (context, index) {
            final row = Material(type: MaterialType.transparency, child: itemBuilder(context, index));
            final clipTop = index == 0;
            final clipBottom = index == itemCount - 1;
            if (!clipTop && !clipBottom) return row;
            // Only the first and last rows touch the card's rounded corners;
            // clipping them keeps InkWell ink inside the card shape like the
            // old card's Material clip without clipping the whole sliver.
            return ClipPath(
              clipper: _CardRowClipper(
                shape: shape,
                textDirection: direction,
                cornerRadius: cornerRadius,
                clipTop: clipTop,
                clipBottom: clipBottom,
              ),
              child: row,
            );
          },
        ),
      ),
    );
  }
}

/// Clips one edge row to the card's rounded top or bottom corners. The card
/// has 4 logical pixels of vertical padding, so the card's top/bottom edge is
/// 4 pixels outside the first/last row; the far edge of the shape is pushed
/// well past the row so only the corners that can actually overlap the row are
/// rounded.
class _CardRowClipper extends CustomClipper<Path> {
  const _CardRowClipper({
    required this.shape,
    required this.textDirection,
    required this.cornerRadius,
    required this.clipTop,
    required this.clipBottom,
  });

  final ShapeBorder shape;
  final TextDirection textDirection;
  final double cornerRadius;
  final bool clipTop;
  final bool clipBottom;

  static const _verticalPadding = 4.0;

  @override
  Path getClip(Size size) {
    final extra = cornerRadius * 2 + 8;
    final double top;
    final double height;
    if (clipTop && clipBottom) {
      top = -_verticalPadding;
      height = size.height + _verticalPadding * 2;
    } else if (clipTop) {
      top = -_verticalPadding;
      height = size.height + _verticalPadding + extra;
    } else {
      top = -extra;
      height = size.height + _verticalPadding + extra;
    }
    return shape.getOuterPath(
      Rect.fromLTWH(0, top, size.width, height),
      textDirection: textDirection,
    );
  }

  @override
  bool shouldReclip(_CardRowClipper oldClipper) =>
      oldClipper.shape != shape ||
      oldClipper.textDirection != textDirection ||
      oldClipper.cornerRadius != cornerRadius ||
      oldClipper.clipTop != clipTop ||
      oldClipper.clipBottom != clipBottom;
}

class _SliverListPageCard extends SingleChildRenderObjectWidget {
  const _SliverListPageCard({
    required this.finish,
    required this.shape,
    required this.margin,
    required this.textDirection,
    required super.child,
  });

  final GlassFinish finish;
  final ShapeBorder shape;
  final EdgeInsets margin;
  final TextDirection textDirection;

  @override
  _RenderSliverListPageCard createRenderObject(BuildContext context) =>
      _RenderSliverListPageCard(finish: finish, shape: shape, margin: margin, textDirection: textDirection);

  @override
  void updateRenderObject(BuildContext context, _RenderSliverListPageCard renderObject) {
    renderObject
      ..finish = finish
      ..shape = shape
      ..margin = margin
      ..textDirection = textDirection;
  }
}

/// Paints the same card as [ListPageCard] behind a lazy sliver list.
///
/// The child sliver is padded by the horizontal [margin] and 4 logical pixels
/// top/bottom, so its rows scroll inside a card whose top-left in the sliver's
/// own coordinate space is `(margin.left, -scrollOffset)`: the viewport passes
/// the sliver's layout offset (not its scroll offset) as `offset`. The card's
/// shadow, fill and hairline edge are recorded once per size/finish into cached
/// layers whose offset follows the scroll position, so scrolling only moves
/// layers instead of rebuilding the full-height card path on every frame. The
/// first and last rows are clipped to the card's rounded corners so their
/// InkWell ink stays inside the card shape like the old card's `Material` clip.
class _RenderSliverListPageCard extends RenderProxySliver {
  _RenderSliverListPageCard({
    required GlassFinish finish,
    required ShapeBorder shape,
    required EdgeInsets margin,
    required TextDirection textDirection,
  }) : _finish = finish,
       _shape = shape,
       _margin = margin,
       _textDirection = textDirection;

  GlassFinish _finish;
  set finish(GlassFinish value) {
    if (identical(value, _finish)) return;
    _finish = value;
    markNeedsPaint();
  }

  ShapeBorder _shape;
  set shape(ShapeBorder value) {
    if (value == _shape) return;
    _shape = value;
    markNeedsPaint();
  }

  EdgeInsets _margin;
  set margin(EdgeInsets value) {
    if (value == _margin) return;
    _margin = value;
    markNeedsPaint();
  }

  TextDirection _textDirection;
  set textDirection(TextDirection value) {
    if (value == _textDirection) return;
    _textDirection = value;
    markNeedsPaint();
  }

  final LayerHandle<OffsetLayer> _cardLayer = LayerHandle<OffsetLayer>();
  final LayerHandle<PictureLayer> _backgroundLayer = LayerHandle<PictureLayer>();
  final LayerHandle<PictureLayer> _edgeLayer = LayerHandle<PictureLayer>();
  Object? _artKey;

  @override
  bool get alwaysNeedsCompositing => true;

  void _rebuildArt(Size size) {
    final rect = Offset.zero & size;
    final path = _shape.getOuterPath(rect, textDirection: _textDirection);

    // Same stacking as [GlassSurface] / [ListPageCard]: shadow under the fill,
    // rows on top of the fill, and the hairline + rim above the rows.
    final backgroundRecorder = ui.PictureRecorder();
    final backgroundCanvas = Canvas(backgroundRecorder);
    if (_finish.shadow case final shadow?) {
      shadow.paint(backgroundCanvas, size);
    }
    backgroundCanvas.drawPath(path, Paint()..color = _finish.fill);
    final backgroundPicture = backgroundRecorder.endRecording();
    _backgroundLayer.layer = PictureLayer(rect)..picture = backgroundPicture;

    final edgeRecorder = ui.PictureRecorder();
    final edgeCanvas = Canvas(edgeRecorder);
    _finish.edge.paint(edgeCanvas, size);
    final edgePicture = edgeRecorder.endRecording();
    _edgeLayer.layer = PictureLayer(rect)..picture = edgePicture;
  }

  void _paintChild(PaintingContext context, Offset offset) => super.paint(context, offset);

  @override
  void paint(PaintingContext context, Offset offset) {
    final sliver = child;
    final SliverGeometry? geometry = sliver?.geometry;
    if (sliver == null || geometry == null || !geometry.visible || geometry.scrollExtent <= 0) return;
    final width = constraints.crossAxisExtent - _margin.horizontal;
    if (width <= 0) {
      _paintChild(context, offset);
      return;
    }
    final size = Size(width, geometry.scrollExtent);
    final key = (_finish, _shape, _margin, _textDirection, size);
    if (key != _artKey) {
      _artKey = key;
      _rebuildArt(size);
    }
    final bounds = Offset.zero & size;
    final cardOrigin = offset + Offset(_margin.left, -constraints.scrollOffset);
    final background = _backgroundLayer.layer!;
    final edge = _edgeLayer.layer!;
    final cardLayer = _cardLayer.layer ??= OffsetLayer();
    cardLayer.offset = cardOrigin;

    // The whole card (background, rows and edge) lives in one offset layer at
    // the card's viewport position, so the rows are painted in card local
    // coordinates that stay constant while scrolling.
    context.pushLayer(cardLayer, (cardContext, _) {
      cardContext.addLayer(background);
      _paintChild(cardContext, Offset(-_margin.left, constraints.scrollOffset));
      cardContext.addLayer(edge);
    }, Offset.zero, childPaintBounds: bounds);
  }

  @override
  void dispose() {
    _cardLayer.layer = null;
    _backgroundLayer.layer = null;
    _edgeLayer.layer = null;
    super.dispose();
  }
}
